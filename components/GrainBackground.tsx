import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

interface GrainBackgroundProps {
    children: ReactNode;
}

export default function GrainBackground({ children }: GrainBackgroundProps) {
    return (
        <View style={styles.container}>
            {/* Soft beige background */}
            <View style={StyleSheet.absoluteFillObject}>
                <LinearGradient
                    colors={['#FAF7F2', '#E6DCCF']}
                    style={StyleSheet.absoluteFillObject}
                />
            </View>

            {/* Grain texture overlay - using opacity for subtle effect */}
            <View style={[StyleSheet.absoluteFillObject, styles.grain]} />

            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FAF7F2',
    },
    grain: {
        backgroundColor: 'transparent',
        opacity: 0.03,
        // This creates a subtle noise effect
        // In production, you could use an actual grain texture image
    },
});
