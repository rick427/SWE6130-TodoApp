import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import EmptyTodos from '../src/components/Empty-Todos';

describe('EmptyTodos Component', () => {
  it('renders empty state message', () => {
    const component = ReactTestRenderer.create(<EmptyTodos />);
    const textElements = component.root.findAllByType(require('react-native').Text);
    const hasMessage = textElements.some(t => 
      t.props.children === 'No Tasks Found'
    );
    expect(hasMessage).toBe(true);
  });
});
