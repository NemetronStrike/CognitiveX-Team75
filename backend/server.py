from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import requests
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__)
CORS(app)

# Hugging Face API setup
HF_API_TOKEN = os.getenv('HF_API_TOKEN', '')
MODEL_ID = 'ibm-granite/granite-3.3-2b-instruct'
API_URL = f'https://api-inference.huggingface.co/models/{MODEL_ID}'

def get_finance_response(prompt):
    """Return finance response based on keywords"""
    
    if 'tax' in prompt:
        return 'Tax planning involves organizing finances to minimize tax liability legally. Key strategies: 1) Maximize retirement contributions (401k, IRA, Roth IRA), 2) Use tax-advantaged accounts (HSA, FSA, 529), 3) Strategic timing of income/deductions, 4) Tax-loss harvesting, 5) Understand tax brackets, 6) Consider itemized vs standard deductions. Consult a tax professional for personalized advice.'
    
    elif 'budget' in prompt:
        return 'Budgeting is fundamental to financial health. Follow the 50/30/20 rule: 50% for needs (housing, utilities, groceries), 30% for wants (entertainment, dining out), 20% for savings and debt repayment. Track expenses, set realistic goals, use budgeting apps, and review monthly. Emergency fund should cover 3-6 months of expenses.'
    
    elif 'invest' in prompt:
        return 'Investment basics: 1) Start early for compound growth, 2) Diversify across asset classes, 3) Consider low-cost index funds, 4) Understand risk tolerance, 5) Dollar-cost averaging reduces timing risk, 6) Rebalance periodically, 7) Tax-advantaged accounts first (401k, IRA). Common investments: stocks, bonds, mutual funds, ETFs, real estate. Never invest money you cannot afford to lose.'
    
    elif 'retirement' in prompt:
        return 'Retirement planning essentials: 1) Start saving early, 2) Contribute to employer 401k (especially with match), 3) Open IRA (Traditional or Roth), 4) Aim to save 10-15% of income, 5) Understand Social Security benefits, 6) Consider healthcare costs, 7) Plan for 25-30 years of retirement. Rule of thumb: need 70-90% of pre-retirement income.'
    
    elif 'debt' in prompt:
        return 'Debt management strategies: 1) List all debts with balances and interest rates, 2) Pay minimums on all debts, 3) Use debt avalanche (highest interest first) or snowball (smallest balance first), 4) Consider debt consolidation, 5) Avoid taking new debt, 6) Build emergency fund to prevent future debt, 7) Negotiate with creditors if struggling.'
    
    elif 'emergency' in prompt:
        return 'Emergency fund guidelines: 1) Save 3-6 months of living expenses, 2) Keep in high-yield savings account, 3) Use only for true emergencies (job loss, medical bills, major repairs), 4) Start with $1,000 minimum, 5) Automate savings, 6) Separate from other savings, 7) Replenish immediately after use.'
    
    elif 'credit' in prompt:
        return 'Credit score improvement: 1) Pay bills on time (35% of score), 2) Keep credit utilization below 30% (30% of score), 3) Maintain old accounts for credit history length, 4) Limit new credit inquiries, 5) Monitor credit reports regularly, 6) Pay down balances, 7) Consider becoming authorized user. Scores range 300-850; 700+ is good, 800+ is excellent.'
    
    elif 'insurance' in prompt:
        return 'Essential insurance types: 1) Health insurance (mandatory in most places), 2) Auto insurance (if you drive), 3) Renters/homeowners insurance, 4) Life insurance (especially with dependents), 5) Disability insurance (protect income), 6) Umbrella policy for high net worth. Shop around annually, understand deductibles, and avoid over-insuring.'
    
    elif 'mortgage' in prompt or 'home' in prompt:
        return 'Home buying financial tips: 1) Save 20% down payment to avoid PMI, 2) Get pre-approved for mortgage, 3) Consider total monthly housing costs (PITI + HOA), 4) Follow 28/36 rule (housing ≤28% of gross income), 5) Shop mortgage rates, 6) Budget for closing costs (2-5% of home price), 7) Maintain emergency fund after purchase.'
    
    elif 'savings' in prompt or 'save' in prompt:
        return 'Savings strategies: 1) Pay yourself first (automate savings), 2) Use high-yield savings accounts, 3) Set specific savings goals, 4) Try the 52-week challenge, 5) Save windfalls (tax refunds, bonuses), 6) Reduce expenses to increase savings rate, 7) Consider CDs for longer-term goals. Aim to save at least 20% of income.'
    
    elif 'financial planning' in prompt or 'finance' in prompt:
        return 'Financial planning steps: 1) Set SMART financial goals, 2) Create and stick to budget, 3) Build emergency fund, 4) Pay off high-interest debt, 5) Start investing for retirement, 6) Protect with insurance, 7) Estate planning (will, beneficiaries), 8) Regular review and adjustment. Consider working with a fee-only financial planner.'
    
    return None  # No specific finance topic found

@app.route('/generate', methods=['POST'])
def generate():
    data = request.get_json()
    prompt = data.get('prompt', '')
    
    if not prompt:
        return jsonify({'error': 'Prompt is required.'}), 400
    
    # Try finance knowledge base first
    finance_response = get_finance_response(prompt.lower())
    if finance_response:
        return jsonify({'response': finance_response})
    
    # Try HF API if available
    if HF_API_TOKEN:
        try:
            headers = {'Authorization': f'Bearer {HF_API_TOKEN}', 'Content-Type': 'application/json'}
            payload = {"inputs": prompt, "parameters": {"max_new_tokens": 300, "temperature": 0.7}}
            
            response = requests.post(API_URL, headers=headers, json=payload, timeout=20)
            if response.status_code == 200:
                result = response.json()
                if isinstance(result, list) and len(result) > 0 and 'generated_text' in result[0]:
                    output = result[0]['generated_text']
                    if prompt in output:
                        output = output.replace(prompt, '').strip()
                    if output and len(output.strip()) > 10:
                        return jsonify({'response': output})
        except:
            pass
    
    # Final fallback
    return jsonify({'response': 'I can help with financial topics like budgeting, investing, retirement planning, tax strategies, debt management, credit scores, insurance, mortgages, and savings. What specific financial topic would you like to learn about?'})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.getenv('PORT', 5000)))