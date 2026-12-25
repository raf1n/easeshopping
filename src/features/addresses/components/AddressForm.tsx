'use client';

import { allDivision, districtsOf, type DivisionName } from '@bangladeshi/bangladesh-address';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { SelectField, TextArea, TextField } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { formValues } from '@/lib/formValues';
import { notify } from '@/lib/notify';
import type { Address, AddressInput } from '@/types/api';
import { useAddAddressMutation, useUpdateAddressMutation } from '../addressesApi';
import { thanasOf } from '../thanas';

interface AddressFormProps {
  /** The address to change. Without it, a new one is added. */
  address?: Address;
  defaults?: Pick<AddressInput, 'name' | 'email'>;
  onClose: () => void;
}

export function AddressForm({ address, defaults, onClose }: AddressFormProps) {
  const [division, setDivision] = useState(address?.division ?? '');
  const [district, setDistrict] = useState(address?.district ?? '');
  const [addAddress, adding] = useAddAddressMutation();
  const [updateAddress, updating] = useUpdateAddressMutation();
  const values = address ?? defaults;

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const input: AddressInput = { ...formValues(event.currentTarget), country: 'Bangladesh' };
    const request = address ? updateAddress({ slug: address.slug, address: input }) : addAddress(input);
    if (await notify(request.unwrap(), 'Address saved')) onClose();
  };

  return (
    <Modal title={address ? 'Change address' : 'New address'} onClose={onClose}>
      <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
        <TextField label="Name" name="name" defaultValue={values?.name} autoComplete="name" maxLength={100} required />
        <TextField label="Phone" name="phone" type="tel" defaultValue={address?.phone} autoComplete="tel" maxLength={50} required />
        <div className="sm:col-span-2">
          <TextField label="Email" name="email" type="email" defaultValue={values?.email} autoComplete="email" maxLength={200} required />
        </div>
        <SelectField
          label="Division"
          name="division"
          value={division}
          onChange={(event) => {
            setDivision(event.target.value);
            setDistrict('');
          }}
          required
        >
          <Options values={allDivision()} />
        </SelectField>
        <SelectField
          label="District"
          name="district"
          value={district}
          onChange={(event) => setDistrict(event.target.value)}
          disabled={!division}
          required
        >
          <Options values={division ? districtsOf(division as DivisionName) : []} />
        </SelectField>
        <SelectField key={district} label="Thana" name="thana" defaultValue={address?.thana ?? ''} disabled={!district} required>
          <Options values={district ? thanasOf(district) : []} />
        </SelectField>
        <div className="sm:col-span-2">
          <TextArea label="House, road and area" name="address" defaultValue={address?.address} rows={2} maxLength={300} required />
        </div>
        <Button type="submit" disabled={adding.isLoading || updating.isLoading} className="sm:col-span-2">
          Save address
        </Button>
      </form>
    </Modal>
  );
}

function Options({ values }: { values: string[] }) {
  return (
    <>
      <option value="">Choose</option>
      {values.map((value) => (
        <option key={value}>{value}</option>
      ))}
    </>
  );
}
