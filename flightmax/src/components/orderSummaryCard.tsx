
import { AdditionalServices } from '@/app/types/types';

interface OrderSummaryCardProps {
  service: AdditionalServices;
}


export default function OrderSummaryCard({ service }: OrderSummaryCardProps) {


    console.log(service,'service')
    return (

        <div
            key={service?.id}
            className=" flex items-center justify-between rounded-2xl bg-[#f8f9fa] p-4 transition-colors hover:bg-[#f1f3f5]">
        
            <div className="flex flex-col">
                <span className="text-[16px] font-bold text-black pr-5">{service?.title}</span>
            </div>
            <span className="text-[17px] font-bold text-black">{service?.price}$</span>

        </div>

    )
}