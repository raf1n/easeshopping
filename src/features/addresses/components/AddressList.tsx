'use client';

import { useState, type ReactNode } from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { Query } from '@/components/ui/Query';
import { Empty } from '@/components/ui/Status';
import type { SessionUser } from '@/features/auth/sessionSlice';
import { notify } from '@/lib/notify';
import type { Address } from '@/types/api';
import { useDeleteAddressMutation, useGetAddressesQuery } from '../addressesApi';
import { AddressForm } from './AddressForm';

interface AddressListProps {
  user: SessionUser;
  title: string;
  /** Adds something to each address, such as the choice at checkout. */
  renderChoice?: (address: Address) => ReactNode;
}

export function AddressList({ user, title, renderChoice }: AddressListProps) {
  const addresses = useGetAddressesQuery(user.email);
  const [deleteAddress, deleting] = useDeleteAddressMutation();
  const [editing, setEditing] = useState<Address | 'new' | null>(null);
  const [removing, setRemoving] = useState<Address | null>(null);

  const remove = async (address: Address) => {
    if (await notify(deleteAddress(address.slug).unwrap(), 'Address deleted')) setRemoving(null);
  };

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="display text-2xl">{title}</h2>
        <Button variant="outline" onClick={() => setEditing('new')}>
          Add address
        </Button>
      </div>
      <Query of={addresses}>
        {(items) =>
          items.length === 0 ? (
            <Empty title="You have no addresses yet" />
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {items.map((address) => (
                <li key={address.slug} className="relative rounded-xl border border-line p-5 has-checked:border-ink has-checked:outline has-checked:outline-ink">
                  {renderChoice?.(address)}
                  <address className="space-y-1 pr-16 not-italic">
                    <p className="font-semibold">{address.name}</p>
                    <p>{address.address}</p>
                    <p>{[address.thana, address.district, address.division].filter(Boolean).join(', ')}</p>
                    <p className="text-muted">{address.phone}</p>
                  </address>
                  <span className="absolute top-3 right-3 z-10 flex">
                    <button type="button" aria-label={`Change the address of ${address.name}`} onClick={() => setEditing(address)} className="rounded-lg p-2 text-muted hover:text-ink">
                      <FiEdit2 />
                    </button>
                    <button type="button" aria-label={`Delete the address of ${address.name}`} onClick={() => setRemoving(address)} className="rounded-lg p-2 text-muted hover:text-danger">
                      <FiTrash2 />
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )
        }
      </Query>
      {editing && (
        <AddressForm
          address={editing === 'new' ? undefined : editing}
          defaults={{ name: user.fullName, email: user.email }}
          onClose={() => setEditing(null)}
        />
      )}
      {removing && (
        <ConfirmModal
          title="Delete this address?"
          message={`${removing.address}, ${removing.thana}`}
          confirmLabel="Delete"
          isBusy={deleting.isLoading}
          onConfirm={() => remove(removing)}
          onClose={() => setRemoving(null)}
        />
      )}
    </section>
  );
}
