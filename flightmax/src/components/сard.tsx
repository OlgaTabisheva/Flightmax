import React from 'react';
import { Button } from './ui/button';
import { AdditionalServices } from '@/app/types/types';

interface CardProps {
  service: AdditionalServices;
  onAdd: ()=>void;
  onRemove: ()=>void;
  isSelected: boolean
}

export const Card = ({ service, onAdd, onRemove, isSelected }: CardProps) => {


  return (
    <div className={` md::min-w-[490px] flex w-full max-w-2xl items-start justify-between rounded-[24px] border p-6 transition-colors `}>
      <div className="flex items-start gap-4 ">
        {isSelected && (
          <div className="mt-1 rounded-full bg-[#1e3a8a] p-1">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-white">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        )}

        <div className="flex items-center gap-2">
          <h3 className="text-lg font-bold text-black">{service?.title}</h3>
        </div>
      </div>
      <div className="flex flex-col items-end gap-4">
        <span className="text-xl font-bold text-black">{service?.price}$</span>
        {isSelected ? (
          <Button variant='secondary' onClick={() => onRemove()}>Удалить</Button>
        ) : (
          <Button variant='primary' onClick={() => onAdd()}>Добавить</Button>)}
      </div>
    </div>
  );
};

