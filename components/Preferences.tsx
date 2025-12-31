import { View, Text, Switch } from 'react-native'
import React, { useState } from 'react'
import { createSettingsStyles } from '@/assets/styles/settings.style'
import useTheme from '@/hooks/useTheme'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'

const Preferences = () => {
    const [isAutoSync, setIsAutoSync] = useState(true);
    const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(false);
    const { isDarkMode, toggleDarkMode, colors } = useTheme();
    const settingsStyles = createSettingsStyles(colors);
  return (
    <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
        <Text style={settingsStyles.sectionTitle}>Preferences</Text>
        <View style={settingsStyles.settingItem}>
            <View style={settingsStyles.settingLeft}>
                <LinearGradient colors={colors.gradients.primary} style={settingsStyles.settingIcon}>
                    <Ionicons name='moon' size={18} color='#fff' />
                </LinearGradient>
                <Text style={settingsStyles.settingText}>Dark Mode</Text>
            </View>
            <Switch
                value={isDarkMode}
                onValueChange={toggleDarkMode}
                thumbColor={"#fff"}
                trackColor={{ false: colors.border, true: colors.primary }}
                ios_backgroundColor={colors.border} />
        </View>
    </LinearGradient>
  )
}

export default Preferences