function toggleCode(id){
  const el=document.getElementById(id);
  el.style.display=(el.style.display==='block'?'none':'block');
}
function runFibonacci(){
  const n=parseInt(document.getElementById('fibN').value);
  if(isNaN(n)||n<0){document.getElementById('fibOutput').innerHTML='Enter a valid n.';return;}
  const dp=Array(n+1).fill(0);
  dp[1]=1;
  for(let i=2;i<=n;i++)dp[i]=dp[i-1]+dp[i-2];
  let html='<table class="dp-table"><tr><th>i</th>';
  for(let i=0;i<=n;i++)html+='<th>'+i+'</th>';
  html+='</tr><tr><td>F(i)</td>';
  for(let i=0;i<=n;i++)html+='<td>'+dp[i]+'</td>';
  html+='</tr></table>';
  html+='<div class="highlight">Fibonacci('+n+') = '+dp[n]+'</div>';
  document.getElementById('fibOutput').innerHTML=html;
}
function runCoinChange(){
  const coins=document.getElementById('coinInput').value.split(',').map(Number);
  const sum=parseInt(document.getElementById('coinSum').value);
  if(coins.some(isNaN)||isNaN(sum)){document.getElementById('coinOutput').innerHTML='Enter valid inputs.';return;}
  const dp=Array(sum+1).fill(0);dp[0]=1;
  for(let c of coins)for(let i=c;i<=sum;i++)dp[i]+=dp[i-c];
  let html='<table class="dp-table"><tr><th>Amount</th>';
  for(let i=0;i<=sum;i++)html+='<th>'+i+'</th>';
  html+='</tr><tr><td>Ways</td>';
  for(let i=0;i<=sum;i++)html+='<td>'+dp[i]+'</td>';
  html+='</tr></table>';
  html+='<div class="highlight">Total ways to make '+sum+' = '+dp[sum]+'</div>';
  document.getElementById('coinOutput').innerHTML=html;
}
function runKnapsack(){
  const wt=document.getElementById('knapWeights').value.split(',').map(Number);
  const val=document.getElementById('knapValues').value.split(',').map(Number);
  const W=parseInt(document.getElementById('knapCap').value);
  if(wt.some(isNaN)||val.some(isNaN)||isNaN(W)||wt.length!==val.length){document.getElementById('knapOutput').innerHTML='Enter valid inputs.';return;}
  const n=wt.length;
  const dp=Array.from({length:n+1},()=>Array(W+1).fill(0));
  for(let i=1;i<=n;i++){
    for(let w=0;w<=W;w++){
      if(wt[i-1]<=w)dp[i][w]=Math.max(val[i-1]+dp[i-1][w-wt[i-1]],dp[i-1][w]);
      else dp[i][w]=dp[i-1][w];
    }
  }
  let html='<table class="dp-table"><tr><th>Item\\Cap</th>';
  for(let i=0;i<=W;i++)html+='<th>'+i+'</th>';
  html+='</tr>';
  for(let i=0;i<=n;i++){html+='<tr><td>'+i+'</td>';
    for(let w=0;w<=W;w++)html+='<td>'+dp[i][w]+'</td>';html+='</tr>';
  }
  html+='</table><div class="highlight">Max value = '+dp[n][W]+'</div>';
  document.getElementById('knapOutput').innerHTML=html;
}
function runMatrixChain(){
  const p=document.getElementById('matrixDims').value.split(',').map(Number);
  if(p.some(isNaN)||p.length<3){document.getElementById('matrixOutput').innerHTML='Enter at least 3 dimensions.';return;}
  const n=p.length;
  const m=Array.from({length:n},()=>Array(n).fill(0));
  for(let L=2;L<n;L++){
    for(let i=1;i<n-L+1;i++){
      const j=i+L-1; m[i][j]=Infinity;
      for(let k=i;k<j;k++){
        const cost=m[i][k]+m[k+1][j]+p[i-1]*p[k]*p[j];
        if(cost<m[i][j])m[i][j]=cost;
      }
    }
  }
  let html='<table class="dp-table"><tr><th>i\\j</th>';
  for(let j=1;j<n;j++)html+='<th>'+j+'</th>'; html+='</tr>';
  for(let i=1;i<n;i++){
    html+='<tr><td>'+i+'</td>';
    for(let j=1;j<n;j++)html+='<td>'+(m[i][j]===Infinity?'-':m[i][j])+'</td>';
    html+='</tr>';
  }
  html+='</table><div class="highlight">Minimum multiplications = '+m[1][n-1]+'</div>';
  document.getElementById('matrixOutput').innerHTML=html;
}
