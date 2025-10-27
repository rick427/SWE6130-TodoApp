import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import NewTodo from '../src/components/New-Todo';

jest.useFakeTimers();

describe('NewTodo Component', () => {
  it('renders form fields', () => {
    const component = ReactTestRenderer.create(<NewTodo onSubmit={() => {}} />);
    const textInputs = component.root.findAllByType(require('react-native').TextInput);
    expect(textInputs.length).toBe(2);
  });

  it('calls onSubmit with correct data', () => {
    const mockSubmit = jest.fn();
    const component = ReactTestRenderer.create(<NewTodo onSubmit={mockSubmit} />);
    const instance = component.root;

    const [nameInput, categoryInput] = instance.findAllByType(require('react-native').TextInput);
    act(() => {
      nameInput.props.onChangeText('Buy milk');
      categoryInput.props.onChangeText('Home');
    });

    const button = instance.findByProps({ onPress: expect.any(Function) });
    act(() => button.props.onPress());

    // Fast-forward the timeout
    act(() => {
      jest.runAllTimers();
    });

    expect(mockSubmit).toHaveBeenCalledWith({
      name: 'Buy milk',
      category: 'Home',
      priority: 'LOW',
    });
  });
});
