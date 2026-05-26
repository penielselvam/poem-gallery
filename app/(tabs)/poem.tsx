// import { View, Text, StyleSheet } from 'react-native';
// import { useLocalSearchParams } from 'expo-router';

// export default function PoemScreen() {
//   const { poem } = useLocalSearchParams();

//   return (
//     <View style={styles.poemContainer}>
//       <Text style={styles.poemText}>{poem}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   poemContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   poemText: {
//     fontSize: 18,
//     textAlign: 'center',
//     fontStyle: 'italic',
//     lineHeight: 24,
//   },
// });


// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import { useLocalSearchParams } from 'expo-router';

// export default function PoemScreen() {
//   const { text } = useLocalSearchParams<{ text: string }>();

//   return (
//     <View style={styles.container}>
//       <Text style={styles.poem}>{text}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//     backgroundColor: '#fff',
//           paddingTop: 70, // ⬅ added

//   },
//   poem: {
//     fontSize: 20,
//     textAlign: 'center',
//     lineHeight: 28,
//     color: '#000',
//   },
// });





// import React from 'react';
// import { ScrollView, Text, StyleSheet } from 'react-native';
// import { useLocalSearchParams } from 'expo-router';
// import { SafeAreaView } from 'react-native-safe-area-context';

// export default function PoemScreen() {
//   const { text } = useLocalSearchParams();

//   return (
//     <SafeAreaView style={{ flex: 1 }}>
//       <ScrollView contentContainerStyle={styles.poemContainer}>
//         <Text style={styles.poemText}>{text}</Text>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   poemContainer: {
//     padding: 20,
//   },
//   poemText: {
//     fontSize: 18,
//     textAlign: 'center',
//     lineHeight: 26,
//     color: '#a3c1fcff',
//   },
// });
// =======================================works partialy down===========================

// import React from 'react';
// import { ScrollView, Text, StyleSheet, Image } from 'react-native';
// import { useLocalSearchParams } from 'expo-router';
// import { SafeAreaView } from 'react-native-safe-area-context';

// export default function PoemScreen() {
//   // const { text, image } = useLocalSearchParams(); // ⬅ get both poem & image
// const { text, image } = useLocalSearchParams<{ text: string; image: string }>(); // ✅ fixed

//   return (
//     <SafeAreaView style={{ flex: 1 }}>
//       <ScrollView contentContainerStyle={styles.poemContainer}>
//         {image && (
//           <Image
//             source={{ uri: image }}
//             style={styles.poemImage}
//             resizeMode="cover"
//           />
//         )}
//         <Text style={styles.poemText}>{text}</Text>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   poemContainer: {
//     padding: 20,
//     alignItems: 'center',
//   },
//   poemImage: {
//     width: '100%',
//     height: 200,
//     borderRadius: 10,
//     marginBottom: 20,
//   },
//   poemText: {
//     fontSize: 18,
//     textAlign: 'center',
//     lineHeight: 26,
//     color: '#a3c1fc', // light blue text
//   },
// });

// ===========================================================

import React from 'react';
import { ScrollView, Text, StyleSheet, Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PoemScreen() {
  const { text, image } = useLocalSearchParams<{ text: string; image: string }>();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#000' }}>
      <ScrollView contentContainerStyle={styles.poemContainer}>
        {image && (
          <Image
            source={{ uri: image }}
            style={styles.poemImage}
            resizeMode="contain" // ✅ show full image without cropping
          />
        )}
        <Text style={styles.poemText}>{text}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  poemContainer: {
    padding: 20,
    alignItems: 'center', // center image and text
  },
  poemImage: {
    width: '100%',
    height: 250, // ✅ fixed height so image is visible fully
    marginBottom: 20,
  },
  poemText: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 26,
    color: '#a3c1fc',
  },
});
