import { useState } from "react";

const TrainingTracker = () => {
    const [trainings, setTrainings] = useState([]);
    const [formData, setFormData] = useState({
        date: '',
        distance: '',
    });

    const parseDate = (dateString) => {
        const [day, month, year] = dateString.split('.');
        const fullYear = year.length === 4 ? year : `20${year}`;
        return new Date(`${fullYear}-${month}-${day}`);
    };

    const isValidDate = (dateString) => {
        const dateRegex = /^\d{2}\.\d{2}\.(\d{2}|\d{4})$/;
        if (!dateRegex.test(dateString)) {
            return false;
        }

        try {
            const [day, month, year] = dateString.split('.');
            const fullYear = year.length === 4 ? year : `20${year}`;
            const date = new Date(`${fullYear}-${month}-${day}`);
            
            return date instanceof Date && !isNaN(date);
        } catch {
            return false;
        }
    };

    const handleInputChange = (e) => {
        const {name, value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.date || !formData.distance) return;

        const distance = parseFloat(formData.distance);
        if (isNaN(distance) || distance <= 0) return;

        if (!isValidDate(formData.date)) {
            alert('Пожалуйста, введите дату в формате ДД.ММ.ГГ или ДД.ММ.ГГГГ');
            return;
        };

        const newTraining = {
            date: formData.date,
            parsedDate: parseDate(formData.date),
            distance: distance
        };

        const existingTrainingIndex = trainings.findIndex(
            training => training.date === formData.date
        );

        if (existingTrainingIndex !== -1) {
            const updatedTrainings = [...trainings];
            updatedTrainings[existingTrainingIndex].distance += distance;
            setTrainings(updatedTrainings);
        } else {
            const updatedTrainings = [...trainings, newTraining]
                .sort((a, b) => b.parsedDate - a.parsedDate);
            setTrainings(updatedTrainings);
        }

        setFormData({
            date: '',
            distance: '',
        });
    };

    const handleDelete = (dateToDelete) => {
        setTrainings(trainings.filter(training => training.date !== dateToDelete));
    };

    return (
        <div className="container">
            <div className="form-container">
                <form id="trainingForm" onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="date">Дата (ДД.ММ.ГГ)</label>
                            <input 
                                type="text"
                                id="date"
                                name="date"
                                placeholder="26.11.25"
                                value={formData.date}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="distance">Пройдено км</label>
                            <input 
                                type="number"
                                id="distance"
                                name="distance"
                                placeholder="5.5"
                                step="0.1"
                                min="0"
                                value={formData.distance}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <button type="submit" className="submit-btn">OK</button>
                    </div>
                </form>
            </div>
            <div className="date-table">
                <div className="table-header">
                    <div className="col-date">Дата (ДД.ММ.ГГ)</div>
                    <div className="col-distance">Пройдено км</div>
                    <div className="col-actions">Действия</div>
                </div>
                <div className="table-body" id="tableBody">
                    {trainings.length === 0 ? (
                        <div className="empty-state">Нет данных о тренировках</div>
                    ) : (
                        <>
                        {trainings.map(training => (
                            <div 
                                className="table-row"
                                key={training.date}
                                date-date={training.date}
                            >
                                <div className="col-date">{training.date}</div>
                                <div className="col-distance">{training.distance.toFixed(1)}</div>
                                <div className="col-actions">
                                    <button 
                                        className="action-btn delete-btn"
                                        title="Удалить"
                                        onClick={() => handleDelete(training.date)}
                                    >
                                        ✘
                                    </button>
                                </div>
                            </div>
                        ))}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TrainingTracker;