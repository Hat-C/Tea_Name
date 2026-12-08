
import React from 'react';

function Tea() {
    //PLEASE CHECK IF THIS RUNS AND HOW IT LOOKS
    const tea = {
        name: 'Green Tea',
        description: 'A refreshing traditional green with green. Its so green.',
        image: ''
    };

    return (
        <div>
            <h1>Tea Collection</h1>

            <div className="tea-list">

                <div className="tea-card">
                    <img
                        src={tea.image || 'https://placehold.co/300x200'}
                        alt={tea.name}
                    />

                    <h2>{tea.name}</h2>

                    <p>{tea.description}</p>

                    <button>View Details</button>
                </div>

            </div>
        </div>
    );
}

export default Tea;
