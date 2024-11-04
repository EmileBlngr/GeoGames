import React, { JSX } from 'react';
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

type ControlledSelectProps<TFieldValues extends FieldValues> = SelectProps & {
  acceptedValues: Array<SelectOption>;
  control: Control<TFieldValues>;
  fieldName: UseControllerProps<TFieldValues>['name'];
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
    fieldName,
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
        name={fieldName}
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
            {acceptedValues.map(option => (
              <MenuItem key={option.value} value={option.value}>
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
