
import React, { useState } from 'react';
import { useTranslation } from '../i18n/i18nContext';
import { CheckCircleIcon, CloseIcon } from './Icons';

interface SubscriptionViewProps {
  onClose: () => void;
  headerImage?: string;
}

const SubscriptionView: React.FC<SubscriptionViewProps> = ({ onClose, headerImage }) => {
  const { translate } = useTranslation();
  const [selectedPlan, setSelectedPlan] = useState<'weekly' | 'monthly' | 'annual'>('monthly');

  // Use the passed header image or a fallback
  const imageToDisplay = headerImage || 'https://placehold.co/300x300/18181b/4ade80/png?text=Premium';

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-gray-900 text-white overflow-hidden animate-fadeIn">
      {/* Top Image Section */}
      <div className="relative w-full h-1/3 flex-shrink-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900 z-10"></div>
        <img 
            src={imageToDisplay} 
            alt="Premium Fiber" 
            className="w-full h-full object-cover opacity-80"
        />
        {/* Close Button */}
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 bg-black/40 backdrop-blur-md rounded-full text-white/80 hover:text-white hover:bg-black/60 transition-all"
        >
            <CloseIcon className="w-6 h-6" />
        </button>
      </div>

      {/* Content Section */}
      <div className="flex-1 flex flex-col px-6 pt-2 pb-8 -mt-12 z-20 overflow-y-auto custom-scrollbar">
        
        <h1 className="text-3xl font-bold text-center mb-6 leading-tight">
          {translate('subscription.title')}
        </h1>

        {/* Features List */}
        <div className="space-y-4 mb-8">
            <FeatureRow text={translate('subscription.feature1')} />
            <FeatureRow text={translate('subscription.feature3')} />
        </div>

        {/* Pricing Options */}
        <div className="space-y-3 mb-6">
            
            {/* Weekly */}
            <PlanOption 
                id="weekly"
                title={translate('subscription.weekly')}
                price={translate('subscription.weeklyPrice')}
                period={translate('subscription.perWeek')}
                badge={translate('subscription.discount')}
                badgeColor="bg-green-500"
                selected={selectedPlan === 'weekly'}
                onSelect={() => setSelectedPlan('weekly')}
            />

            {/* Monthly */}
            <PlanOption 
                id="monthly"
                title={translate('subscription.monthly')}
                price={translate('subscription.monthlyPrice')}
                period={translate('subscription.perMonth')}
                selected={selectedPlan === 'monthly'}
                onSelect={() => setSelectedPlan('monthly')}
            />

            {/* Annual */}
            <PlanOption 
                id="annual"
                title={translate('subscription.annual')}
                price={translate('subscription.annualPrice')}
                period={translate('subscription.perYear')}
                badge={translate('subscription.save')}
                badgeColor="bg-yellow-500 text-black"
                selected={selectedPlan === 'annual'}
                onSelect={() => setSelectedPlan('annual')}
            />

        </div>

        {/* Subscribe Button */}
        <div className="mt-auto space-y-4">
            <button 
                onClick={onClose} // For demo, just closes
                className="w-full bg-green-500 hover:bg-green-400 text-white font-bold py-4 rounded-xl text-lg transition-all shadow-lg shadow-green-500/20 transform active:scale-[0.98]"
            >
                {translate('subscription.subscribe')}
            </button>

            {/* Footer Links */}
            <div className="flex justify-center text-xs text-gray-500 space-x-4">
                <button className="hover:text-gray-300 transition-colors">{translate('subscription.terms')}</button>
                <span>•</span>
                <button className="hover:text-gray-300 transition-colors">{translate('subscription.restore')}</button>
                <span>•</span>
                <button className="hover:text-gray-300 transition-colors">{translate('subscription.privacy')}</button>
            </div>
        </div>

      </div>
    </div>
  );
};

const FeatureRow = ({ text }: { text: string }) => (
    <div className="flex items-center gap-3">
        <div className="bg-green-500/20 p-1 rounded-full">
            <CheckCircleIcon className="w-5 h-5 text-green-400" />
        </div>
        <span className="text-gray-200 font-medium text-lg">{text}</span>
    </div>
);

interface PlanOptionProps {
    id: string;
    title: string;
    price: string;
    period: string;
    badge?: string;
    badgeColor?: string;
    selected: boolean;
    onSelect: () => void;
}

const PlanOption: React.FC<PlanOptionProps> = ({ title, price, period, badge, badgeColor, selected, onSelect }) => (
    <div 
        onClick={onSelect}
        className={`relative flex items-center justify-between p-4 rounded-2xl border-2 transition-all duration-200 cursor-pointer ${
            selected 
            ? 'border-green-500 bg-gray-800' 
            : 'border-gray-700 bg-gray-800/50 hover:bg-gray-800'
        }`}
    >
        <div className="flex items-center gap-4">
            {/* Radio Circle */}
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${selected ? 'border-green-500' : 'border-gray-500'}`}>
                {selected && <div className="w-3 h-3 bg-green-500 rounded-full" />}
            </div>
            
            <div className="flex flex-col">
                <div className="flex items-center gap-2">
                    <span className={`font-bold text-lg ${selected ? 'text-white' : 'text-gray-300'}`}>{title}</span>
                    {badge && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeColor || 'bg-green-500 text-white'}`}>
                            {badge}
                        </span>
                    )}
                </div>
                <div className="text-gray-400 text-sm">
                    {/* Placeholder description logic */}
                    {title === 'Annual' ? 'Billed once a year' : ''}
                </div>
            </div>
        </div>

        <div className="text-right">
             <span className="font-bold text-lg text-white">{price}</span>
             <span className="text-sm text-gray-400">{period}</span>
        </div>
    </div>
);

export default SubscriptionView;
    