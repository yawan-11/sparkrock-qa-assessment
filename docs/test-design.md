# Quality Assessment & Automation Strategy - Saleor Paper Storefront

## 1. Application, Scope & Objective

Application under test: Saleor Paper Storefront
URL: https://demo.saleor.io/en/default
Area under test: Customer purchase journey
Automation stack: Playwright + TypeScript
Environment: Saleor demo/test environment

Objective:
Validate the reliability of the critical purchase flow and automate a small set of high-value regression scenarios.

Scope:
Product selection -> Cart -> Checkout -> Customer information -> Shipping -> Payment -> Order confirmation

Out of scope:
Admin workflows, deep security testing, performance testing, exhaustive cross-browser coverage, and third-party payment-provider validation.

## 2. Test Strategy

Testing will be risk based and focused on the purchase journey because failures in cart state, pricing, checkout, payment, or order creation directly affect customers and revenue.

Playwright UI automation will cover the critical E2E purchase flow and one negative checkout scenario. Because the demo data may change, tests will avoid unnecessary hardcoded product values. For this exercise, Chromium will be used.

Environment limitation:

The public demo currently has no payment gateway configured. The checkout can be validated through the Payment step, but order submission cannot be completed in this environment.

## 3. Risk / Coverage

TC-01
Scenario: Complete Checkout Through Payment and Validate Order Total
Type: Positive / E2E
Priority: P0
Automate: Yes

TC-02
Scenario: Prevent checkout when required customer information is missing
Type: Negative
Priority: P0
Automate: Yes

TC-03
Scenario: Preserve selected product/variant through cart and checkout
Type: Integrity
Priority: P1
Automate: No

TC-04
Scenario: Recalculate totals correctly when quantity changes
Type: Business rule
Priority: P1
Automate: No

TC-05
Scenario: Ensure failed payment does not create a completed order
Type: Negative
Priority: P0
Automate: No

TC-06
Scenario: Prevent duplicate order creation on repeated submission
Type: Edge / Integrity
Priority: P0
Automate: No

TC-07
Scenario: Preserve market/currency consistency throughout purchase
Type: Integrity
Priority: P1
Automate: No

TC-08
Scenario: Validate free-shipping threshold boundary
Type: Boundary / Business rule
Priority: P1
Automate: No

## 4. Detailed Test Cases

### TC-01 - Complete Checkout Through Payment and Validate Order Total

Priority: P0
Type: Positive / End-to-End
Automation: Yes

Preconditions:

- Storefront is available.
- Selected product is available and in stock.
- Test checkout/payment path is available.

Steps:

1. Open the storefront.
2. Select an available product and variant.
3. Add the product to the cart.
4. Verify product, variant, quantity, and price in the cart.
5. Proceed to checkout.
6. Enter valid required customer information.
7. Complete the available shipping and test-payment steps.
8. Submit the order.

Expected result:

- Correct product and variant remain throughout checkout.
- Customer information is accepted.
- Selected shipping method remains correct.
- Shipping charge is included in the final total.
- Payment step is reached successfully.

### TC-02 - Prevent Checkout When Required Customer Information Is Missing

Priority: P0
Type: Negative / Validation
Automation: Yes

Preconditions:

- An available product is present in the cart.
- Checkout is accessible.

Steps:

1. Proceed from the cart to checkout.
2. Leave one or more required customer fields empty.
3. Attempt to continue.

Expected result:

- Checkout does not proceed while required information is missing.
- Relevant validation feedback is displayed.
- Cart contents remain unchanged.
- No order is created.

## 5. Observations / Defects Found During Exploration

### OBS-01 - Free-Shipping Threshold Messaging Is Inconsistent

At a cart subtotal of exactly $75.00, the application displays "You qualify for free shipping!" and Shipping = Free, while the storefront states "Free shipping on orders over $75.00."

Expected:
The displayed threshold wording and implemented business rule should be consistent.

Status:
Requirement clarification required: >= $75.00 vs > $75.00

### OBS-02 - Checkbox Control Does Not Respond When Clicking the Checkbox Itself

Affected options:

- Create an account for faster checkout next time
- Email me with news and offers

Actual result:
Clicking directly on the checkbox does not change its state. Clicking the associated text label toggles the option on/off.

Expected result:
Both the checkbox control and its associated label should toggle the option.

Severity: Low-Medium
Type: Functional / Usability

### OBS-03 - Shipping Cost Is Not Reflected Until Payment Step

Actual result:
On the Shipping step, EMS ($34.20) is selected, but the order summary still shows Shipping = Free and Total = $45.00.

After continuing to Payment, the summary correctly updates to:

- Subtotal: $45.00
- Shipping: $34.20
- Total: $79.20

Expected:
The order summary should reflect the selected shipping method and updated total immediately on the Shipping step.

Severity: Medium
Type: Functional / UI state synchronization
