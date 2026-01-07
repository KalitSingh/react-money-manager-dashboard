import {Component} from 'react'
import {v4 as uuidv4} from 'uuid' // a package

import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'
import './index.css'

const transactionTypeOptions = [
  {
    optionId: 'BALANCE',
    displayText: 'Balance',
    logoImg:
      'https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png',
  },
  {
    optionId: 'INCOME',
    displayText: 'Income',
    logoImg:
      'https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
    logoImg:
      'https://assets.ccbp.in/frontend/react-js/money-manager/delete.png',
  },
]

const initialTransactionHistoryDetails = [
  {id: uuidv4(), title: 'Salary', amount: 5000, type: 'Income'},
  {id: uuidv4(), title: 'Salary', amount: 5000, type: 'Income'},
  {id: uuidv4(), title: 'Salary', amount: 5000, type: 'Income'},
  {id: uuidv4(), title: 'Salary', amount: 5000, type: 'Income'},
]

class MoneyManager extends Component {
  constructor(props) {
    super(props)
    this.state = {
      title: '',
      amount: '',
      activeOptionId: 'Income',
      moneyDetailsHistory: initialTransactionHistoryDetails,
    }
  }

  render() {
    return (
      <>
        <div className="money-manager-main-container">
          <div className="money-manager-card">
            <h1 className="money-manager-title">Hi, Richard</h1>
            <p className="money-manager-description">
              Welcome Back to Your{' '}
              <span className="money-manager-description-highlight">
                Money Manager
              </span>
            </p>
          </div>
          <ul className="money-cards-container">
            {transactionTypeOptions.map(eachItem => (
              <MoneyDetails eachItem={eachItem} key={eachItem.optionId} />
            ))}
          </ul>
          <div className="transactionIteam-container">
            <div className="transaction-main-container">
              <div className="add-transaction-section">
                <h1 className="transaction-heading">Add Transaction</h1>
                <form>
                  <div className="form-elements-container">
                    <label className="input-label-ele" htmlFor="title">
                      TITLE
                    </label>
                    <input
                      className="input-element"
                      id="title"
                      type="text"
                      placeholder="TITLE"
                    />
                  </div>
                  <div className="form-elements-container">
                    <label className="input-label-ele" htmlFor="title">
                      AMOUNT
                    </label>
                    <input
                      className="input-element"
                      id="amount"
                      type="number"
                      placeholder="AMOUNT"
                    />
                  </div>

                  <div className="form-elements-container">
                    <label className="input-label-ele" htmlFor="moneytype">
                      Type
                    </label>
                    <select className="input-element" id="moneytype">
                      <option name="type">Income</option>
                      <option name="type">Expenses</option>
                    </select>
                  </div>
                  <div>
                    <button type="submit" className="transaction-form-btn">
                      Add
                    </button>
                  </div>
                </form>
              </div>
              <div className="transaction-history-section">
                <h1 className="transaction-heading">History</h1>
                <ul className="transaction-items-container">
                  <li className="transaction-item-container transaction-item-header">
                    <div className="transaction-items">
                      <p className="input-label-ele">Title</p>
                      <p className="input-label-ele">Amount</p>
                      <p className="input-label-ele">Type</p>
                    </div>
                    <span className="empty">{}</span>
                  </li>
                  {initialTransactionHistoryDetails.map(eachItem => (
                    <TransactionItem eachItem={eachItem} key={eachItem.id} />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }
}

export default MoneyManager
