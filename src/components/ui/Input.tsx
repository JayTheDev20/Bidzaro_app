import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
}

export function Input({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  containerClassName,
  className,
  ...props
}: InputProps) {
  return (
    <View className={`mb-4 ${containerClassName || ''}`}>
      {label && (
        <Text className="text-gray-700 font-medium mb-2 text-sm">
          {label}
        </Text>
      )}
      
      <View
        className={`
          flex-row items-center
          border-2 rounded-lg px-4 py-3
          ${error ? 'border-red-500' : 'border-gray-200'}
          ${props.editable === false ? 'bg-gray-100' : 'bg-white'}
        `}
      >
        {leftIcon && <View className="mr-3">{leftIcon}</View>}
        
        <TextInput
          className={`
            flex-1 text-base text-gray-900
            ${className || ''}
          `}
          placeholderTextColor="#9CA3AF"
          {...props}
        />
        
        {rightIcon && <View className="ml-3">{rightIcon}</View>}
      </View>

      {error && (
        <Text className="text-red-500 text-xs mt-1">
          {error}
        </Text>
      )}

      {hint && !error && (
        <Text className="text-gray-500 text-xs mt-1">
          {hint}
        </Text>
      )}
    </View>
  );
}
