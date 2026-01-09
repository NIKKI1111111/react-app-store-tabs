// Write your code here
import './index.css'

const TabItem = props => {
  const {details, isActive, updateActiveTabId} = props
  const {tabId, displayText} = details

  const onClickTabItem = () => {
    updateActiveTabId(tabId)
  }

  const apply = isActive ? 'colorr' : ''
  return (
    <div className="but">
      <li>
        <button
          type="button"
          onClick={onClickTabItem}
          className={`kk ${apply}`}
        >
          {displayText}
        </button>
      </li>
    </div>
  )
}

export default TabItem
