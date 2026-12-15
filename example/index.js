import {AppRegistry} from 'react-native';
import {name as appName} from './app.json';
import App from './src/route';

AppRegistry.registerComponent(appName, () => App);
