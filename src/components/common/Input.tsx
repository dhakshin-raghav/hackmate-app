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
}) => {
    const { isDarkMode } = useThemeStore();
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    // Focus state styling for that "Premium" glow
    const getBorderColor = () => {
        if (error) return 'border-red-500';
        if (isFocused) return 'border-blue-600';
        return isDarkMode ? 'border-slate-800' : 'border-slate-200';
    };

    return (
        <View className={`w-full ${className}`}>
            {/* Label: Left aligned with tight tracking */}
            {label && (
                <Text
                    className={`text-xs font-bold mb-1.5 uppercase tracking-wider ${error ? 'text-red-500' : isDarkMode ? 'text-slate-400' : 'text-slate-500'
                        }`}
                >
                    {label}
                </Text>
            )}

            <View
                className={`flex-row items-center border-2 rounded-xl transition-all ${getBorderColor()} ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'
                    } ${disabled ? 'opacity-50' : ''}`}
            >
                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    secureTextEntry={type === 'password' && !isPasswordVisible}
                    keyboardType={type === 'email' ? 'email-address' : 'default'}
                    editable={!disabled}
                    multiline={multiline}
                    numberOfLines={numberOfLines}
                    autoCapitalize={autoCapitalize}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholderTextColor={isDarkMode ? '#64748b' : '#94a3b8'}
                    selectionColor="#2563eb" // Blue-600 cursor
                    className={`flex-1 px-4 py-3.5 text-base font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}
                    style={{ textAlignVertical: multiline ? 'top' : 'center' }}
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

            {/* Error Message with proper padding */}
            {error && (
                <View className="flex-row items-center mt-1.5 ml-1">
                    <View className="w-1 h-1 rounded-full bg-red-500 mr-1.5" />
                    <Text className={`text-xs font-medium ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>
                        {error}
                    </Text>
                </View>
            )}
        </View>
    );
};