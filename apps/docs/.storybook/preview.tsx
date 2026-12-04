import type { Decorator, Preview } from '@storybook/react-vite';
import '@kbiz-ui/tokens/fonts.css';
import '@kbiz-ui/tokens/tokens.css';
import './preview.css';

const withDensity: Decorator = (Story, context) => (
  <div data-density={context.globals.density} className="kb-story-root">
    <Story />
  </div>
);

const preview: Preview = {
  decorators: [withDensity],
  globalTypes: {
    density: {
      description: '화면 밀도',
      toolbar: {
        title: '밀도',
        icon: 'component',
        items: [
          { value: 'default', title: '기본 (32px)' },
          { value: 'compact', title: '촘촘하게 (28px)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { density: 'default' },
  parameters: {
    controls: { expanded: true },
    // 접근성 위반을 오류로 취급한다. 색대비(color-contrast)도 포함한다.
    a11y: { test: 'error' },
  },
};

export default preview;
