import { TouchableOpacity } from 'react-native';

// Re-export TouchableOpacity so code that previously used AnimatedPressable
// keeps working after reverting to the original interaction component.
export default TouchableOpacity;
