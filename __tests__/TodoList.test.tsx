import ReactTestRenderer from 'react-test-renderer';
import { Text } from 'react-native';

import TodoList from '../src/components/Todo-List';

describe('TodoList Component', () => {
  const todos:any = [
    { name: 'Read Book', category: 'Leisure', priority: 'LOW' },
    { name: 'Study React Native', category: 'School', priority: 'HIGH' },
  ] as const;

  it('renders all todos correctly', () => {
    const renderer = ReactTestRenderer.create(<TodoList todos={todos} />);
    const root = renderer.root;

    const textElements = root.findAllByType(Text);
    const renderedText = textElements.map(el => el.props.children);

    expect(renderedText).toContain('Read Book');
    expect(renderedText).toContain('Study React Native');
  });
});
