import OrderSummaryCard from './orderSummaryCard';
import { AdditionalServices } from '@/app/types/types';
import { Button } from './ui/button';
import { Handbag } from 'lucide-react';



interface OrderSummaryProps {
  selectedServices: AdditionalServices[];
}

const OrderSummary = ({ selectedServices }: OrderSummaryProps) => {


  const total = selectedServices.reduce((acc: number, item: AdditionalServices) => acc + item.price, 0);

  return (
    <div className="lg:w-96  md:w-full max-w-2xl rounded-[32px] border bg-white p-8 shadow-sm ">
      <h2 className="mb-6 text-[22px] font-bold text-black text-left">Ваш заказ:</h2>
      <div className="flex flex-col gap-3 " >
        {selectedServices && selectedServices.map((service: AdditionalServices) => (
          <OrderSummaryCard key={service.id} service={service} />
        ))}
      </div>

      {selectedServices.length !== 0 && <hr className="my-8 border-gray-100" />}


      {selectedServices.length !== 0 ?
        <div className="flex flex-col gap-6">
          <div className="flex item-end justify-between">
            <span className="text-[16px] font-medium text-gray-400">Общая цена</span>
            <span className="text-[32px] font-bold leading-none text-black">{total}$</span>
          </div>

          <Button variant='primary' size='lg'>
            Перейти к оплате
          </Button>

          <p className="text-center text-[14px] text-gray-400">
            Проверьте свой выбор перед оплатой
          </p>
        </div> : <div className='flex flex-col justify-items-center lg:min-w-[312px]'>

          <Handbag color="grey" size={48} className='w-full ' />
          <span className="text-center text-[16px] font-medium text-gray-400">Ваш заказ пуст</span>

          <span className="text-center text-[16px] font-medium text-gray-400">Для заказа выберите услугу</span>
        </div>

      }
    </div>
  );
};

export default OrderSummary;