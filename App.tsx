import * as React from 'react';
import { StatusBar } from 'react-native';
import DashboardScreen from './src/utils/screens/DashboardScreen';

const App: React.FC = () => {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#3498db" />
      <DashboardScreen />
    </>
  );
};

export default App;
