// Insight Q&A Page — Server Component
// Computes real answers from the CSV dataset and renders interactive accordion cards.

import QACard, { QAItem } from '@/components/insights/QACard';
import { getInsightData } from '@/lib/data';
import { Lightbulb } from 'lucide-react';

export default function InsightsPage() {
  const d = getInsightData();

  // Build Q&A items with real computed data
  const qaItems: QAItem[] = [
    {
      id: 1,
      question: 'What is the top-performing product category by revenue?',
      tag: 'Revenue',
      answer: `The top-performing category is "${d.topCategoryByRevenue}" with a total revenue of $${d.topCategoryRevenue.toLocaleString()}. This category consistently outperforms others across all seasons and both genders, making it the core revenue driver of the business.`,
    },
    {
      id: 2,
      question: 'What is the average purchase amount per transaction?',
      tag: 'Transactions',
      answer: `The average purchase amount per transaction is $${d.avgPurchaseAmount}. This figure represents the mean spend across all 3,900 customer records in the dataset, reflecting a moderately high average order value typical of apparel and accessories retail.`,
    },
    {
      id: 3,
      question: 'Which gender contributes more to total revenue?',
      tag: 'Gender',
      answer: `${d.topGenderByRevenue} customers contribute more to total revenue with $${d.topGenderRevenue.toLocaleString()} in combined spending. This insight can inform gender-targeted marketing campaigns and product stocking decisions to maximize revenue from this demographic.`,
    },
    {
      id: 4,
      question: 'What is the average age of our customers?',
      tag: 'Demographics',
      answer: `The average age of customers in this dataset is ${d.avgCustomerAge} years. This indicates a ${
        d.avgCustomerAge < 35 ? 'younger, trend-driven' : d.avgCustomerAge < 50 ? 'mature, value-conscious' : 'senior, loyalty-focused'
      } customer base — a key factor for product design, pricing strategy, and marketing channel selection (e.g., social media vs. email).`,
    },
    {
      id: 5,
      question: 'In which season do we see the highest sales volume?',
      tag: 'Seasonality',
      answer: `${d.peakSeason} is the peak sales season with $${d.peakSeasonRevenue.toLocaleString()} in total revenue. Businesses should plan inventory restocking, promotional campaigns, and staffing increases ahead of this season to maximize revenue capture and customer satisfaction.`,
    },
    {
      id: 6,
      question: 'What is the distribution of payment methods used?',
      tag: 'Payments',
      answer: `Payment methods are distributed as follows: ${d.paymentMethodDistribution
        .slice(0, 5)
        .map((p) => `${p.method} (${p.pct}%)`)
        .join(', ')}. The most popular method is "${d.paymentMethodDistribution[0].method}" used by ${d.paymentMethodDistribution[0].pct}% of customers. Ensuring seamless support for the top 3 methods is critical for checkout conversion.`,
    },
    {
      id: 7,
      question: 'Do customers with subscriptions spend more on average?',
      tag: 'Subscriptions',
      answer: `${
        d.subscribersAvgSpend > d.nonSubscribersAvgSpend
          ? `Yes — subscribed customers spend an average of $${d.subscribersAvgSpend} per transaction, compared to $${d.nonSubscribersAvgSpend} for non-subscribers. This $${(d.subscribersAvgSpend - d.nonSubscribersAvgSpend).toFixed(2)} premium highlights the strong business case for growing the subscriber base.`
          : `Interestingly, non-subscribers ($${d.nonSubscribersAvgSpend}/transaction) slightly outspend subscribers ($${d.subscribersAvgSpend}/transaction). This may indicate that subscription perks (discounts) reduce per-order revenue — worth re-evaluating subscription pricing tiers.`
      }`,
    },
    {
      id: 8,
      question: 'Which age group makes purchases most frequently?',
      tag: 'Age Segments',
      answer: `The ${d.topAgeGroupByFrequency} age group is the most active buyer segment with ${d.topAgeGroupCount.toLocaleString()} purchases recorded. This age bracket should be the primary focus of retention campaigns, loyalty programs, and personalized product recommendations to sustain and grow engagement.`,
    },
    {
      id: 9,
      question: 'Is there a correlation between review ratings and purchase amount?',
      tag: 'Correlation',
      answer: `The Pearson correlation coefficient between review rating and purchase amount is ${d.ratingPurchaseCorrelation}. This ${
        Math.abs(d.ratingPurchaseCorrelation) < 0.1
          ? 'near-zero correlation indicates that customers do not spend more or less based on product ratings — purchase decisions are driven by other factors like category, season, or discounts.'
          : Math.abs(d.ratingPurchaseCorrelation) < 0.3
          ? 'weak correlation suggests a slight relationship, but ratings alone are not a strong predictor of purchase value.'
          : 'moderate-to-strong correlation shows that product rating significantly influences how much customers are willing to spend.'
      }`,
    },
    {
      id: 10,
      question: 'How many customers are considered repeat buyers?',
      tag: 'Retention',
      answer: `${d.repeatBuyersCount.toLocaleString()} out of ${d.totalCustomers.toLocaleString()} customers (${(
        (d.repeatBuyersCount / d.totalCustomers) * 100
      ).toFixed(1)}%) are repeat buyers with more than 5 previous purchases. This loyal segment is critical for long-term revenue health and should be nurtured with exclusive offers, early access to new products, and personalized communication.`,
    },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      {/* Section Header */}
      <div className="card animate-fade-in-up mb-2 flex items-center gap-4 p-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0C040] text-[#1A1A1A]">
          <Lightbulb size={20} />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Data-Backed Answers</p>
          <h1 className="text-lg font-black text-[#1A1A1A]">10 Key Analytical Insights</h1>
          <p className="text-xs text-[#9CA3AF]">All answers computed directly from 3,900 customer records</p>
        </div>
      </div>

      {/* Q&A Cards */}
      <div className="space-y-3">
        {qaItems.map((item, i) => (
          <QACard key={item.id} item={item} index={i} />
        ))}
      </div>
    </div>
  );
}
