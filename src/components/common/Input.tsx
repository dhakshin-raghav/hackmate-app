import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useThemeStore } from '../../stores/themeStore';

interface InputProps {
    label?: string;
    placeholder?: string;
    value: string;
    onChangeText: (text: string) => void;
    type?: 'text' | 'email' | 'password';
    error?: string;
    disabled?: boolean;
    className?: string;
    multiline?: boolean;
    numberOfLines?: number;
    autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
    keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad' | 'number-pad';
    maxLength?: number;
    autoFocus?: boolean;
    textAlign?: 'left' | 'center' | 'right';
    leftIcon?: React.ReactNode;
    autoComplete?: 'email' | 'name' | 'off';
}

export const Input: React.FC<InputProps> = ({
    label,
    placeholder,
    value,
    onChangeText,
    type = 'text',
    error,
    disabled = false,
    className = '',
    multiline = false,
    numberOfLines = 1,
    autoCapitalize,
    keyboardType,
    maxLength,
    autoFocus = false,
    textAlign = 'left',
    leftIcon,
    autoComplete,
}) => {
    const { isDarkMode } = useThemeStore();
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const isFloating = isFocused || value.length > 0;

    const getBorderColor = () => {
        if (error) return 'border-red-500';
        if (isFocused) return 'border-blue-600';
        return isDarkMode ? 'border-slate-800' : 'border-slate-200';
    };

    return (
        <View className={`w-full ${className}`}>
            {/* Input Container */}
            <View
                className={`flex-row items-center rounded-2xl border ${getBorderColor()} ${
                    isDarkMode ? 'bg-slate-900' : 'bg-white'
                }`}
            >
                {label && (
                    <Text
                        className={`absolute left-4 ${isFloating ? 'top-2 text-[10px]' : 'top-3.5 text-sm'} ${
                            error
                                ? 'text-red-500'
                                : isDarkMode
                                ? 'text-slate-400'
                                : 'text-slate-500'
                        }`}
                    >
                        {label}
                    </Text>
                )}

                {leftIcon && (
                    <View className="pl-4">
                        {leftIcon}
                    </View>
                )}

                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    secureTextEntry={type === 'password' && !isPasswordVisible}
                    keyboardType={
                        keyboardType || (type === 'email' ? 'email-address' : 'default')
                    }
                    editable={!disabled}
                    multiline={multiline}
                    numberOfLines={numberOfLines}
                    autoCapitalize={autoCapitalize}
                    maxLength={maxLength}
                    autoFocus={autoFocus}
                    autoComplete={autoComplete}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholderTextColor={isDarkMode ? '#64748b' : '#94a3b8'}
                    selectionColor="#2563eb"
                    className={`flex-1 ${leftIcon ? 'pl-2 pr-4' : 'px-4'} ${label ? 'pt-6 pb-2.5' : 'py-3.5'} text-base font-medium ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}
                    style={{
                        textAlignVertical: multiline ? 'top' : 'center',
                        textAlign,
                    }}
                />

                {type === 'password' && (
                    <TouchableOpacity
                        className="pr-4 py-3"
                        onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                    >
                        <Text className="text-xs font-bold text-blue-600">
                            {isPasswordVisible ? 'HIDE' : 'SHOW'}
                        </Text>
                    </TouchableOpacity>
                )}
            </View>

            {/* Error Message */}
            {error && (
                <View className="flex-row items-center mt-1.5 ml-1">
                    <View className="w-1 h-1 rounded-full bg-red-500 mr-1.5" />
                    <Text
                        className={`text-xs font-medium ${
                            isDarkMode ? 'text-red-400' : 'text-red-600'
                        }`}
                    >
                        {error}
                    </Text>
                </View>
            )}
        </View>
    );
};
