export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company?: string;
  metric: {
    value: number;
    suffix: string;
    label: string;
    verified: boolean;
  };
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "WhatzBot completely transformed how we manage customer queries and WooCommerce orders. The webhook automation saves us hours every day, and our response time is now instant.",
    name: "Rahul Mehta",
    role: "eCommerce Store Owner",
    metric: {
      value: 0,
      suffix: "%",
      label: "Increase in conversion rates",
      verified: false,
    },
  },
  {
    quote:
      "The drag-and-drop builder is incredibly easy to use. I built my first chatbot in less than an hour without any coding. Highly recommended for growing businesses.",
    name: "Priya Sharma",
    role: "Digital Marketing Consultant",
    metric: {
      value: 0,
      suffix: "%",
      label: "Improvement in client satisfaction",
      verified: false,
    },
  },
  {
    quote:
      "Order confirmations and payment updates are fully automated now. WhatzBot helped us reduce manual errors and improve customer satisfaction significantly.",
    name: "Amit Verma",
    role: "Shopify Seller",
    metric: {
      value: 0,
      suffix: "%",
      label: "Increase in customer engagement",
      verified: false,
    },
  },
];
