import React from 'react';

import { ScrollView } from 'react-native';

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import FlatCards from './src/components/common/FlatCards';

import ElevatedCards from './src/components/common/ElevatedCards';

import FancyCard from './src/components/common/FancyCard';

import ActionCard from './src/components/common/ActionCard';

import ContactList from './src/components/common/ContactList';

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <ScrollView>
          <FlatCards />
          <ElevatedCards />
          <FancyCard />
          <ActionCard />
          <ContactList />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;
