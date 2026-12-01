import { useContext, useState } from 'react';
import { SurveyContext } from '../SurveyContext';
import { QUESTION_TYPES } from '../surveyReducer';
import styles from '../StudentWork.module.css';

// Question Item Component - Students will add Edit/Delete functionality here
export function QuestionItem({ question }) {
  //HINT: use these with controlled form
  const [workingText, setWorkingText] = useState(question.question);
  const { dispatch, state } = useContext(SurveyContext);
  const isEditing = state.ui.editingQuestionId === question.id;
  const [editingOptionIndex, setEditingOptionIndex] = useState(null);
  const [workingOptionText, setWorkingOptionText] = useState('');

  // Helper function to convert type to title case
  const formatQuestionType = (type) => {
    return type
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join('-');
  };

  const handleEdit = () => {
    // Hint: Use SET_EDITING_QUESTION action
    setWorkingText(question.question);
    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: { questionId: question.id },
    });
  };

  const handleSave = () => {
    // Hint: Use UPDATE_QUESTION_TEXT action with workingText
    dispatch({
      type: 'UPDATE_QUESTION_TEXT',
      payload: {
        id: question.id,
        newText: workingText,
      },
    });
  };

  const handleDelete = () => {
    // Hint: Show confirmation dialog, then use DELETE_QUESTION action
    if (!window.confirm('Are you sure you want to delete this question?')) {
      return;
    }

    dispatch({
      type: 'DELETE_QUESTION',
      payload: {
        id: question.id,
      },
    });
  };

  const handleCancel = () => {
    setWorkingText(question.question);
    //Dispatches SET_EDITING_QUESTION action with question ID
    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: { questionId: null },
    });
  };

  const handleAddOption = () => {
    const optionText = prompt('Enter new option text:');
    if (!optionText || optionText.trim() === '') return;

    dispatch({
      type: 'ADD_OPTION_TO_QUESTION',
      payload: {
        questionId: question.id,
        optionText: optionText.trim(),
      },
    });
  };

  const handleEditOption = (index, option) => {
    setEditingOptionIndex(index);
    setWorkingOptionText(option);
  };

  const handleCancelEditOption = () => {
    setEditingOptionIndex(null);
    setWorkingOptionText('');
  };

  const handleSaveOption = () => {
    dispatch({
      type: 'UPDATE_OPTION_TEXT',
      payload: {
        questionId: question.id,
        optionIndex: editingOptionIndex,
        newText: workingOptionText,
      },
    });
    handleCancelEditOption();
  };

  const handleDeleteOption = (index) => {
    dispatch({
      type: 'DELETE_OPTION_FROM_QUESTION',
      payload: { questionId: question.id, optionIndex: index },
    });
  };

  return (
    <div className={styles['question-item']}>
      <div className={styles['question-header']}>
        <span className={styles['question-type']}>
          Question Type: {formatQuestionType(question.type)}
        </span>
        <div className={styles['question-actions']}>
          {isEditing && (
            <button
              type="button"
              onClick={handleSave}
              className={styles['save-btn']}
            >
              Save
            </button>
          )}
          {isEditing ? (
            <button className={styles['edit-btn']} onClick={handleCancel}>
              Cancel
            </button>
          ) : (
            <button className={styles['edit-btn']} onClick={handleEdit}>
              Edit
            </button>
          )}

          <button className={styles['delete-btn']} onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>

      {isEditing ? (
        <div className={styles['question-content']}>
          <input
            value={workingText}
            onChange={(e) => setWorkingText(e.target.value)}
          />
        </div>
      ) : (
        <div className={styles['question-content']}>
          <h3>{question.question}</h3>
        </div>
      )}

      {question.type === QUESTION_TYPES.MULTIPLE_CHOICE && (
        <div className={styles['options-section']}>
          <h4>Answer Options:</h4>
          <ul>
            {question.options.map((option, index) => (
              <li key={index} className={styles['option-item']}>
                {editingOptionIndex === index ? (
                  <>
                    <input
                      value={workingOptionText}
                      onChange={(e) => setWorkingOptionText(e.target.value)}
                    ></input>

                    <div className={styles['option-actions']}>
                      <button
                        className={styles['option-save-btn']}
                        onClick={handleSaveOption}
                      >
                        Save
                      </button>

                      <button
                        className={styles['option-cancel-btn']}
                        onClick={handleCancelEditOption}
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <span className={styles['option-text']}>{option}</span>

                    <div className={styles['option-actions']}>
                      <button
                        className={styles['option-edit-btn']}
                        onClick={() => handleEditOption(index, option)}
                      >
                        Edit
                      </button>

                      <button
                        className={styles['option-delete-btn']}
                        onClick={() => handleDeleteOption(index)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
          <div className={styles['option-actions']}>
            <button className={styles['add-option']} onClick={handleAddOption}>
              Add Option
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
