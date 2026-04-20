/* eslint-disable */
import * as ReactLib from 'react';

function iconMock(name: string) {
  return () => ReactLib.createElement('span', { 'data-icon': name });
}

module.exports = {
  DismissRegular: iconMock('DismissRegular'),
  AddRegular: iconMock('AddRegular'),
  WeatherSunnyRegular: iconMock('WeatherSunnyRegular'),
  WeatherMoonRegular: iconMock('WeatherMoonRegular'),
};
