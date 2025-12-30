'use client';
import { services } from '@/mock/services';
import { AdditionalServices } from './types/types';
import Header from '@/components/header';
import OrderSummary from '@/components/orderSummary';
import { useState } from 'react';
import { Card } from '@/components/сard';



export default function AncillaryServicesPage() {

  const [selectedServices, setSelectedServices] = useState<AdditionalServices[]>([])

  const handleAddService = (service: AdditionalServices) => {
    setSelectedServices((prev) => [...prev, service])
  }

  const handleRemoveService = (serviceId: number) => {
    setSelectedServices((prev) => prev.filter((s) => s.id !== serviceId))
  }

  return (
    <main className="min-h-screen  bg-gray-50 p-4 pb-32 md:pb-10 ">
      <Header />
      <div className="mt-4 max-w-6xl mx-auto flex flex-col md:flex-row gap-6 items-start justify-center">
        <section className=" w-full md:flex-[2] md:col-span-2 ">
          <div className="mb-6 lg:mb-8">
            <h2 className="text-2xl font-bold text-foreground lg:text-3xl text-center">Дополнительные услуги</h2>
          </div>
          <div className='flex flex-col lg:flex-row gap-6 content-center md:items-center lg:items-start'>
            <div className="flex flex-col gap-6 lg:gap-8 md:min-w-[490px] ">
              {services && services.map((service) => {
                const isSelected = selectedServices.some((s) => s.id === service.id)
                return (
                  <Card
                    key={service.id}
                    service={service}
                    isSelected={isSelected}
                    onAdd={() => handleAddService(service)}
                    onRemove={() => handleRemoveService(service.id)}
                  />
                )
              })}
            </div>
            <aside className="lg:sticky lg:top-6 md:min-w-[490px] ">
              {selectedServices && <OrderSummary selectedServices={selectedServices} />}
            </aside></div>
        </section>
      </div >
    </main >
  );
}

