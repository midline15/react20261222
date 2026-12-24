import { useState } from 'react';
import {
  Alert, Box, Stack, TextField, Button, Typography,
  Paper, IconButton, InputAdornment,
  Link
} from '@mui/material';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import { useNavigate } from 'react-router-dom';

// 아이디와 비밀번호 입력창에 똑같이 적용할 디자인입니다.
const inputStyle = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '14px',
    backgroundColor: '#f8f9fd',
    transition: 'all 0.2s',
    '& fieldset': { borderColor: '#e4e7f0' },
    '&:hover fieldset': { borderColor: '#a5a6ee' },
    '&.Mui-focused': { backgroundColor: '#fff' },
    '&.Mui-focused fieldset': { borderColor: '#6657e8' }
  },
  '& .MuiInputLabel-root.Mui-focused': { color: '#6657e8' }
};

function Login() {
  const navigate = useNavigate();
  // 아이디와 비밀번호를 저장합니다.
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');

  // 비밀번호를 보여줄지, 가릴지 결정합니다.
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState(false);

  // 로그인 버튼을 누르거나 Enter 키를 누르면 실행됩니다.
  const fnLogin = (e) => {
    e.preventDefault(); // 화면이 새로고침되지 않도록 합니다.

    fetch(`http://localhost:3000/user/login`,{
      method: "POST",
      headers:{"Content-type" : "application/json"},
      body : JSON.stringify({userId, pwd:password})
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message);
      })
  };

  return (
    // 회원가입 페이지와 동일한 전체 화면 배경입니다.
    <Box sx={{
      minHeight: '100dvh', boxSizing: 'border-box',
      display: 'grid', placeItems: 'center',
      px: 2, py: { xs: 3, sm: 5 },
      background: 'radial-gradient(ellipse at 15% 15%, #e1dcff 0%, transparent 48%), radial-gradient(ellipse at 90% 90%, #ccebf5 0%, transparent 45%), #f5f6fc'
    }}>
      {/* 가운데 로그인 카드: 화면 크기에 맞게 넓이가 달라집니다. */}
      <Paper elevation={0} sx={{
        width: '100%', maxWidth: 470, boxSizing: 'border-box',
        p: { xs: 3, sm: 4.5 },
        borderRadius: { xs: '24px', sm: '30px' },
        border: '1px solid rgba(255,255,255,0.9)',
        boxShadow: '0 24px 80px rgba(62, 53, 124, 0.14)'
      }}>
        {/* 로그인 제목과 자물쇠 아이콘 */}
        <Stack alignItems="center" spacing={1} sx={{ mb: 4 }}>
          <Box sx={{
            width: 62, height: 62, borderRadius: '20px',
            display: 'grid', placeItems: 'center', color: 'white',
            background: 'linear-gradient(135deg, #9182fb, #6150dc)',
            boxShadow: '0 8px 22px rgba(102,87,232,0.3)', mb: 1
          }}>
            <LockRoundedIcon sx={{ fontSize: 30 }} />
          </Box>

          <Typography component="h1" sx={{
            fontSize: 30, fontWeight: 800, color: '#20213a',
            letterSpacing: '-1.5px'
          }}>
            로그인
          </Typography>
          <Typography sx={{ fontSize: 14, color: '#74788c' }}>
            아이디와 비밀번호를 입력해 주세요.
          </Typography>
        </Stack>

        {/* 아이디, 비밀번호를 입력하는 영역입니다. */}
        <Box component="form" onSubmit={fnLogin}>
          <Stack spacing={2.5}>
            {/* 아이디를 입력하면 userId에 저장합니다. */}
            <TextField fullWidth required label="아이디"
              placeholder="아이디를 입력하세요"
              variant="outlined" autoComplete="username"
              value={userId} onChange={(e) => setUserId(e.target.value)}
              sx={inputStyle} />

            {/* 비밀번호를 입력하면 password에 저장합니다. */}
            <TextField fullWidth required label="비밀번호"
              placeholder="비밀번호를 입력하세요"
              type={showPassword ? 'text' : 'password'}
              variant="outlined" autoComplete="current-password"
              value={password} onChange={(e) => setPassword(e.target.value)}
              sx={inputStyle}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      {/* 눈 모양 버튼을 누르면 비밀번호가 보이거나 숨겨집니다. */}
                      <IconButton type="button" edge="end"
                        aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
                        onClick={() => setShowPassword(!showPassword)}
                        onMouseDown={(e) => e.preventDefault()}>
                        {showPassword ? <VisibilityOffRoundedIcon /> : <VisibilityRoundedIcon />}
                      </IconButton>
                    </InputAdornment>
                  )
                }
              }} />

            {/* 로그인 버튼: 마우스를 올리면 색상이 진해지고 조금 위로 움직입니다. */}
            <Button type="submit" fullWidth variant="contained" disableElevation
              sx={{
                py: 1.7, borderRadius: '14px', fontSize: 16,
                fontWeight: 700, textTransform: 'none', color: '#fff',
                background: 'linear-gradient(100deg, #7866f0, #5c4bd7)',
                boxShadow: '0 8px 20px rgba(102,87,232,0.25)',
                transition: 'all 0.2s',
                '&:hover': {
                  background: 'linear-gradient(100deg, #6957e5, #5140ca)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 24px rgba(102,87,232,0.32)'
                }
              }}>
              로그인
            </Button>
            <Typography sx={{ fontSize: 16, color: '#74788c' }}>
                아이디가 없으시다면? <Link href="/" onClick={(e)=>{
                    e.preventDefault();
                    navigate("/join");
                }}>클릭!</Link>
            </Typography>
            {/* 서버에 연결하기 전에는 안내 메시지만 표시합니다. */}
            {notice && (
              <Alert severity="info" sx={{ borderRadius: '12px' }}>
                입력 확인이 완료되었습니다. 실제 로그인은 서버 연결 후 가능합니다.
              </Alert>
            )}
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}

export default Login;