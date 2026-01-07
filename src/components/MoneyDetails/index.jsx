//  {
//     optionId: 'EXPENSES',
//     displayText: 'Expenses',
//   },

import './index.css'

const MoneyDetails = props => {
  const {eachItem} = props
  const {displayText, logoImg} = eachItem
  console.log(displayText)

  return (
    <>
      <li className={`money-card ${displayText}`}>
        <img
          className="money-card-logo"
          src={logoImg}
          alt={displayText.toLowerCase()}
        />
        <div className="money-card-details">
          <h1 className="money-card-details-type">{displayText}</h1>
          <p className="money-card-details-amount">Rs 50000</p>
        </div>
      </li>
    </>
  )
}

export default MoneyDetails
