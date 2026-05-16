# Shipping Strategy Preview

## Project purpose

Build a clickable Next.js prototype for a Shopify APM take-home assignment. The prototype shows how Shopify could help a new merchant create a risk-aware starter shipping setup without pretending the system can guarantee the perfect rate.

## Product thesis

Merchants are not abandoning shipping setup because they cannot understand fields. They abandon because Shopify asks them to make a high-stakes business decision with incomplete data.

The product should help a merchant create a starter setup, show the assumptions behind it, preview what customers see, preview merchant shipping-gap risk, and make the setup easy to undo.

## Design system guidance

This prototype follows Shopify-admin-inspired Polaris patterns:

- Page, card, banner, badge, select, text field, range slider, collapsible, and layout patterns are based on Polaris component guidance.
- Colors use Shopify admin-style semantic roles: background, surface, text, secondary text, border, success, warning, and critical.
- The UI is intentionally restrained: light gray page background, white cards, clear hierarchy, visible primary action, and minimal decoration.
- Copy avoids fake precision. It uses ranges, confidence levels, estimate labels, assumptions, and undo.

Sources checked:

- Shopify Polaris React components: https://polaris-react.shopify.com/components
- Shopify Polaris color tokens: https://polaris-react.shopify.com/design/colors/color-tokens
- Shopify App Home and Polaris web components direction: https://shopify.dev/docs/api/app-home

## MVP scope

- New merchant
- US domestic shipping only
- One fulfillment location
- General shipping profile only
- Flat-rate starter setup
- Optional free shipping threshold
- Product category-based guidance
- Package dimension confirmation
- Estimated label cost range
- Confidence level
- Undo setup

## Out of scope

- International shipping
- Carrier-calculated live rates
- Multi-location fulfillment
- Multiple shipping profiles
- 3PL workflows
- Duties and taxes
- Exact profitability prediction

## Flow

1. Shipping required before launch
2. Store data check
3. Confirm average package
4. Choose starter strategy
5. Interactive customer and merchant impact preview
6. Applied setup with undo

## Mock data

The prototype uses local mock data only. Product categories are:

- Lightweight apparel
- Beauty products
- Home goods
- Heavy cookware

The Heavy cookware category intentionally lowers confidence and warns that flat-rate shipping may be risky for heavy or distant shipments.

## Interaction requirements

- Step navigation
- Product category dropdown
- Package type selection
- Dimension inputs
- Recommended strategy preview
- Expandable Conversion-first and Margin-protective alternatives
- Order subtotal slider
- Shipping rate slider
- Free shipping threshold slider
- Dynamic customer checkout preview
- Dynamic merchant impact preview
- Risk badge update
- Apply setup
- Undo setup

## Hosting readiness

This app is ready for Vercel as a standard Next.js project.

- Framework: Next.js
- Install command: `npm install`
- Build command: `npm run build` (`next build --webpack`)
- Output directory: managed by Vercel for Next.js
- Environment variables: none required

## Metrics for assignment discussion

- Shipping setup completion rate
- Time to shipping-ready state
- First successful checkout rate
- No-rate checkout errors
- Support tickets about shipping setup
- Merchant edits after applying setup
- Undo rate
- First order conversion after launch
- Free shipping threshold adoption
- Estimated shipping gap after first 10 orders

## Video script

0:00-0:15

"Shopify says 40% of merchants abandon shipping setup. My read is that this is not just a form-design problem. Shipping is a pricing decision disguised as configuration. New merchants are worried that if they charge too much, customers leave; if they charge too little, they lose margin; and if they configure it wrong, checkout may fail."

0:15-0:30

"That fear is rational. Shipping cost is one of the biggest checkout friction points, and Shopify's own shipping model depends on weights, package dimensions, zones, markets, and rate types. So my solution is not to make a magical recommendation. It is to help merchants make a safer decision."

0:30-0:45

"This prototype is called Shipping Strategy Preview. It creates a starter shipping setup, but only after showing what Shopify knows, what is missing, and how confident the estimate is."

0:45-1:10

"Here, the merchant sees that shipping is required before launch. Shopify checks the store basics: US market is active, fulfillment is in Brooklyn, 18 of 22 products have weights, and the default package is missing. Instead of hiding that, the flow shows medium confidence and asks the merchant to confirm their average package."

1:10-1:25

"Next, Shopify does not say 'use this exact rate.' It shows a range. For lightweight apparel using a poly mailer, the balanced starter range is $5.95 to $7.95, with free shipping between $65 and $85. The merchant still owns the choice."

1:25-1:50

"This is the key screen. On the left, the merchant sees what the customer sees at checkout. On the right, they see the estimated shipping gap. When I move the order subtotal slider, the customer preview and merchant impact update together. The aha moment is consequence preview: the merchant can finally see the tradeoff before saving."

1:50-2:00

"I would measure shipping setup completion, time to shipping-ready state, first successful checkout rate, support tickets about shipping, and how often merchants undo or edit the setup. The main risk is estimate accuracy, so the MVP uses ranges, confidence labels, and an obvious undo."
