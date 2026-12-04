import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../FormField';
import { Upload } from './Upload';
import { formatFileSize, matchesAccept, type UploadFile } from './uploadFile';

const file = (name: string, size = 100, type = '') => new File([new Uint8Array(size)], name, { type });

const fileInput = (container: HTMLElement) => container.querySelector<HTMLInputElement>('input[type="file"]')!;

describe('upload helpers', () => {
  it('크기 표시', () => {
    expect(formatFileSize(512)).toBe('512 B');
    expect(formatFileSize(1536)).toBe('1.5 KB');
    expect(formatFileSize(10 * 1024 * 1024)).toBe('10 MB');
    expect(formatFileSize(150 * 1024)).toBe('150 KB');
  });

  it('accept 검사', () => {
    expect(matchesAccept({ name: '견적서.PDF', type: 'application/pdf' }, '.pdf,.xlsx')).toBe(true);
    expect(matchesAccept({ name: 'a.png', type: 'image/png' }, 'image/*')).toBe(true);
    expect(matchesAccept({ name: 'a.exe', type: '' }, '.pdf,image/*')).toBe(false);
    expect(matchesAccept({ name: 'a.exe', type: '' }, undefined)).toBe(true);
  });
});

describe('Upload', () => {
  it('버튼이 파일 선택 창을 열고, 고른 파일이 목록에 나온다', async () => {
    const onChange = vi.fn();
    const { container } = render(<Upload aria-label="첨부" multiple onChange={onChange} />);
    const input = fileInput(container);
    const click = vi.spyOn(input, 'click');
    await userEvent.click(screen.getByRole('button', { name: '첨부 파일 선택' }));
    expect(click).toHaveBeenCalled();

    await userEvent.upload(input, [file('견적서.pdf', 2048), file('사업자등록증.png', 300)]);
    expect(onChange).toHaveBeenCalledTimes(1);
    const list: UploadFile[] = onChange.mock.calls[0]![0];
    expect(list.map((f) => f.name)).toEqual(['견적서.pdf', '사업자등록증.png']);
    expect(list[0]!.file).toBeInstanceOf(File);
    const items = within(screen.getByRole('list', { name: '첨부 파일' })).getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('견적서.pdf2 KB');
  });

  it('multiple이 아니면 새 파일이 기존 파일을 바꾼다', async () => {
    const onChange = vi.fn();
    const { container } = render(<Upload aria-label="첨부" defaultFileList={[{ uid: '1', name: '옛파일.pdf' }]} onChange={onChange} />);
    await userEvent.upload(fileInput(container), file('새파일.pdf'));
    expect(onChange.mock.calls[0]![0].map((f: UploadFile) => f.name)).toEqual(['새파일.pdf']);
  });

  it('형식·크기·개수를 검사하고 한국어로 알린다', async () => {
    const onReject = vi.fn();
    const onChange = vi.fn();
    const { container } = render(
      <Upload aria-label="첨부" multiple accept=".pdf" maxSize={1024} maxCount={2} defaultFileList={[{ uid: '1', name: '기존.pdf' }]} onChange={onChange} onReject={onReject} />,
    );
    const input = fileInput(container);
    // jsdom의 userEvent.upload는 accept로 걸러 버리므로 change를 직접 일으킨다.
    await act(async () => {
      fireEvent.change(input, { target: { files: [file('악성.exe'), file('큰파일.pdf', 2048), file('a.pdf'), file('b.pdf')] } });
    });
    expect(onReject).toHaveBeenCalledWith([
      "'악성.exe'은(는) 첨부할 수 없는 형식입니다.",
      "'큰파일.pdf'은(는) 1 KB를 넘어 첨부할 수 없습니다.",
      '파일은 최대 2개까지 첨부할 수 있습니다.',
    ]);
    expect(onChange.mock.calls[0]![0].map((f: UploadFile) => f.name)).toEqual(['기존.pdf', 'a.pdf']);
    expect(screen.getByRole('status')).toHaveTextContent('최대 2개');
  });

  it('beforeUpload가 문자열을 돌려주면 오류로 보여 준다', async () => {
    const onChange = vi.fn();
    const { container } = render(
      <Upload aria-label="첨부" multiple beforeUpload={(f) => (f.name.includes('주민') ? '개인정보가 담긴 파일은 올릴 수 없습니다.' : true)} onChange={onChange} />,
    );
    await userEvent.upload(fileInput(container), [file('주민등록등본.pdf'), file('계약서.pdf')]);
    expect(screen.getByRole('status')).toHaveTextContent('개인정보가 담긴 파일은 올릴 수 없습니다.');
    expect(onChange.mock.calls[0]![0].map((f: UploadFile) => f.name)).toEqual(['계약서.pdf']);
  });

  it('삭제 버튼은 파일 이름으로 읽히고, 지우면 다음 삭제 버튼으로 포커스가 간다', async () => {
    const onChange = vi.fn();
    render(
      <Upload
        aria-label="첨부"
        defaultFileList={[
          { uid: '1', name: 'a.pdf', size: 10 },
          { uid: '2', name: 'b.pdf', size: 10 },
        ]}
        onChange={onChange}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'a.pdf 삭제' }));
    expect(onChange).toHaveBeenCalledWith([{ uid: '2', name: 'b.pdf', size: 10 }]);
    await waitFor(() => expect(screen.getByRole('button', { name: 'b.pdf 삭제' })).toHaveFocus());
    await userEvent.click(screen.getByRole('button', { name: 'b.pdf 삭제' }));
    await waitFor(() => expect(screen.getByRole('button', { name: '첨부 파일 선택' })).toHaveFocus());
  });

  it('url이 있으면 이름이 내려받기 링크다. 읽기 전용이면 추가·삭제가 없다', () => {
    render(<Upload readOnly defaultFileList={[{ uid: '1', name: '계약서.pdf', url: '/files/1' }]} />);
    expect(screen.getByRole('link', { name: '계약서.pdf' })).toHaveAttribute('href', '/files/1');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('끌어다 놓는 영역: Enter·Space로 열고, 놓은 파일을 받는다', async () => {
    const onChange = vi.fn();
    const { container } = render(<Upload aria-label="첨부" drag hint="PDF, 10MB 이하" onChange={onChange} />);
    const zone = screen.getByRole('button', { name: '첨부 파일을 끌어다 놓거나 눌러서 고르세요' });
    expect(zone).toHaveAccessibleDescription('PDF, 10MB 이하');
    const click = vi.spyOn(fileInput(container), 'click');
    zone.focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(click).toHaveBeenCalledTimes(2);
    await act(async () => {
      fireEvent.drop(zone, { dataTransfer: { files: [file('끌어온.pdf')] } });
    });
    expect(onChange.mock.calls[0]![0][0].name).toBe('끌어온.pdf');
  });

  it('비활성이면 열리지 않는다', async () => {
    const { container } = render(<Upload aria-label="첨부" disabled />);
    const click = vi.spyOn(fileInput(container), 'click');
    expect(screen.getByRole('button', { name: '첨부 파일 선택' })).toBeDisabled();
    expect(click).not.toHaveBeenCalled();
  });

  it('FormField 라벨과 연결되고 접근성 위반이 없다', async () => {
    const { container } = render(
      <>
        <FormField label="첨부 파일" help="PDF만 올릴 수 있습니다.">
          <Upload defaultFileList={[{ uid: '1', name: '계약서.pdf', size: 2048, url: '/f/1' }]} />
        </FormField>
        <FormField label="증빙">
          <Upload drag />
        </FormField>
      </>,
    );
    expect(screen.getByRole('button', { name: '첨부 파일 파일 선택' })).toHaveAccessibleDescription('PDF만 올릴 수 있습니다.');
    expect(screen.getByRole('button', { name: '증빙 파일을 끌어다 놓거나 눌러서 고르세요' })).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });
});
