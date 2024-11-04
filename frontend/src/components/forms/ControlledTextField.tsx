import React, { JSX, ChangeEvent } from 'react';
import TextField, { TextFieldProps } from '@mui/material/TextField';
import {
  Control,
  Controller,
  FieldValues,
  UseControllerProps
} from 'react-hook-form';

type ControlledTextFieldProps<TFieldValues extends FieldValues> =
  TextFieldProps & {
    // eslint-disable-next-line no-unused-vars
    onChange?: (e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => void;
    control: Control<TFieldValues>;
    fieldName: UseControllerProps<TFieldValues>['name'];
    rules?: UseControllerProps<TFieldValues>['rules'];
    defaultValue?: UseControllerProps<TFieldValues>['defaultValue'];
    size?: 'small' | 'medium';
  };

function ControlledTextField<TFieldValues extends FieldValues>(
  props: ControlledTextFieldProps<TFieldValues>
): JSX.Element {
  const {
    onChange,
    rules,
    control,
    fieldName,
    defaultValue,
    size,
    ...otherProps
  } = props;
  return (
    <Controller
      control={control}
      name={fieldName}
      rules={rules}
      defaultValue={defaultValue}
      render={({ field }) => (
        <TextField
          fullWidth
          variant="outlined"
          size={size || 'small'}
          {...field}
          onChange={e => {
            if (onChange) onChange(e);
            field.onChange(e.target.value);
          }}
          {...otherProps}
          slotProps={{
            input: {
              sx: {
                fontSize: '0.875rem'
              }
            },
            inputLabel: {
              shrink: true
            }
          }}
        />
      )}
    />
  );
}

export default ControlledTextField;
