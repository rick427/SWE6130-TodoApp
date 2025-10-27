import React from 'react';
import { Text } from 'react-native';
import ReactTestRenderer, { act } from 'react-test-renderer';
import Todos from '../src/components/Todos';

describe('Todos Component', () => {
  it('renders with default todo', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    // ✅ Wrap initial render in act
    act(() => {
      renderer = ReactTestRenderer.create(<Todos />);
    });

    const textElements = renderer!.root.findAllByType(Text);
    const hasDefault = textElements.some(
      node => node.props.children === 'Finish SWE6130 Exam'
    );

    expect(hasDefault).toBe(true);
  });

  it('toggles to NewTodo mode when the button is pressed', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;

    act(() => {
      renderer = ReactTestRenderer.create(<Todos />);
    });

    const button = renderer!.root.findByProps({ onPress: expect.any(Function) });

    // ✅ Wrap any state-updating interactions in act
    act(() => {
      button.props.onPress();
    });

    const textElements = renderer!.root.findAllByType(Text);
    const hasNewTodo = textElements.some(node => node.props.children === 'New Todo');

    expect(hasNewTodo).toBe(true);
  });
});
