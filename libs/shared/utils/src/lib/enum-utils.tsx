import _ from 'lodash';

export const enumToSelectOptions = (_enum: any, noFormatting?: boolean) => {
  return Object.keys(_enum).map((key) => ({
    value: key,
    label: noFormatting ? _enum[key] : _.capitalize(_enum[key])
  }));
};
