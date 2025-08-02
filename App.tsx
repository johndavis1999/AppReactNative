import { SafeAreaView } from "react-native"
import { HelloWorldScreen } from "./src/presentation/screens/HelloWorldScreen"
import { CounterScreen } from "./src/presentation/screens/CounterScreen"
import { PaperProvider } from "react-native-paper"
import { CounterM3Screen } from "./src/presentation/screens/CounterM3Screen"
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';

const iconRender = (props: any) => (
  <FontAwesome6
    {...props}
    iconStyle="solid"
  />
);

export const App = () => {
  return (
    <PaperProvider settings={{icon: iconRender}}>
      <SafeAreaView style={{ flex: 1 }}>
        {/*<HelloWorldScreen name="John Marcos Davis"/>*/}
        {/* <CounterScreen /> */}
        <CounterM3Screen />
      </SafeAreaView>
    </PaperProvider>
  )
}