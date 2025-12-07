import React from 'react';

import { ScrollView } from 'react-native';

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import FlatCards from './src/components/common/FlatCards';

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <ScrollView>
          <FlatCards />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;
