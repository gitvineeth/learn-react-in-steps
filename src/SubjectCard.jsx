import React, { useState } from 'react';

export default function SubjectCard(props) {

return (
<div class="mark-sheet">
<p>Subject:{props.subject}</p>
<p>Marks :{props.mark}</p>
</div>
);
}