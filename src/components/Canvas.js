import React, { useEffect } from 'react'
import Chart from 'chart.js/auto';

function Canvas(props) {

    useEffect(() => {
        var ctx = document.getElementById(`chart${props.chart_data.id}`).getContext('2d');
        new Chart(ctx, props.chart_data);
    }, [])
    
  return (
    <div>
        <canvas id={`chart${props.chart_data.id}`} width={100} height={45} />
    </div>
  )
}

export default Canvas
