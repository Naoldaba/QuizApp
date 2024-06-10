import HistoryComponent from './index';

export default {
  title: 'Components/History',
  component: HistoryComponent,
};

const Template = args => <HistoryComponent {...args} />;
export const History = Template.bind({});

History.args = {
  goHome: () => {},
};
