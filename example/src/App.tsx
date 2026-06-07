import { View, StyleSheet } from 'react-native';
import { NitroTimerView } from 'react-native-nitro-timer';

export default function App() {
  const endTime = new Date(Date.now() + 60 * 60 * 1000).toISOString();

  return (
    <View style={styles.container}>
      <NitroTimerView
        endTime={endTime}
        autoStart={true}
        criticalThreshold={300}
        format="HH:MM:SS"
        showDays={true}
        hideZeroHours={false}
        fontSize={16}
        textColor="#32a852"
        criticalColor="#FF0000"
        fontWeight="normal"
        textAlign="center"
        pauseWhenNotVisible={false}
        continueInBackground={true}
        style={styles.box}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    width: 60,
    height: 60,
    marginVertical: 20,
  },
});
