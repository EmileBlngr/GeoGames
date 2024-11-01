import {
  Control,
  Controller,
  FieldValues,
  UseControllerProps
} from 'react-hook-form';
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectProps
} from '@mui/material';
import { SelectOption } from '../../types/crosscuttings';
import React, { JSX } from 'react';

type ControlledSelectProps<TFieldValues extends FieldValues> = SelectProps & {
  acceptedValues: Array<SelectOption>;
  control: Control<TFieldValues>;
  name: UseControllerProps<TFieldValues>['name'];
  rules?: UseControllerProps<TFieldValues>['rules'];
  defaultValue?: UseControllerProps<TFieldValues>['defaultValue'];
  size?: 'small' | 'medium';
};

function ControlledSelect<TFieldValues extends FieldValues>(
  props: ControlledSelectProps<TFieldValues>
): JSX.Element {
  const {
    acceptedValues,
    control,
    name,
    defaultValue,
    disabled,
    label,
    size,
    ...otherProps
  } = props;
  return (
    <FormControl sx={{ width: '100%' }}>
      <InputLabel size={size && size !== 'small' ? 'normal' : 'small'}>
        {label}
      </InputLabel>
      <Controller
        control={control}
        name={name!}
        defaultValue={defaultValue}
        render={({ field }) => (
          <Select
            size={size || 'small'}
            label={label}
            onChange={field.onChange}
            onBlur={field.onBlur}
            inputRef={field.ref}
            defaultValue={defaultValue}
            disabled={disabled}
            {...otherProps}
          >
            {acceptedValues.map((option, index) => (
              <MenuItem key={index} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        )}
      />
    </FormControl>
  );
}

export default ControlledSelect;
