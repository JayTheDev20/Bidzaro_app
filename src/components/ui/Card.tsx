import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import type { ViewProps } from 'react-native';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'outlined';
}

export function Card({ 
  children, 
  onPress, 
  variant = 'default',
  className,
  ...props 
}: CardProps) {
  const variantClasses = {
    default: 'bg-white rounded-lg',
    elevated: 'bg-white rounded-lg shadow-md',
    outlined: 'bg-white rounded-lg border border-gray-200',
  };

  const content = (
    <View 
      className={`${variantClasses[variant]} ${className || ''}`}
      {...props}
    >
      {children}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <View className={`p-4 border-b border-gray-100 ${className || ''}`}>{children}</View>;
}

export function CardBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return <View className={`p-4 ${className || ''}`}>{children}</View>;
}

export function CardFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return <View className={`p-4 border-t border-gray-100 ${className || ''}`}>{children}</View>;
}
