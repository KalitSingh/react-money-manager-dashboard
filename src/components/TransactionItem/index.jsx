import './index.css'

const TransactionItem = () => {
  console.log('Ok')
  return (
    <li className="transaction-item-container">
      <div className="transaction-items">
        <p className="input-label-ele">Title</p>
        <p className="input-label-ele">Amount</p>
        <p className="input-label-ele">Type</p>
      </div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/money-manager/delete.png"
        alt="delete"
        className="history-delete-icon"
      />
    </li>
  )
}

export default TransactionItem
