import dayjs from 'dayjs';
import robotProfileImage from '../assets/robot.png';
import userProfileImage from '../assets/user.png';
import loadingSpinner from '../assets/loading-spinner.gif';
import './ChatMessage.css';

export function ChatMessage({ message, sender, timestamp, isLoading }) {
  const time = timestamp
    ? dayjs(timestamp).format('h:mma')
    : dayjs().format('h:mma');
  return (
    <div className={
      sender === 'user'
        ? 'chat-message-user'
        : 'chat-message-robot'
    }>
      {
        sender === 'robot' && (
          <img
            src={robotProfileImage}
            className="chat-message-profile"
          />
        )
      }
      <div className="chat-message-text">
        {
          isLoading
            ? <img src={loadingSpinner} className="loading-spinner" alt="Loading..." />
            : message
        }
        <p className="time">
          {time}
        </p>
      </div>
      {
        sender === 'user' && (
          <img
            src={userProfileImage}
            className="chat-message-profile"
          />
        )
      }
    </div>
  );
}