
export interface UserState {
  user: any | null;
  isLoggedIn: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  user: null,
  isLoggedIn: false,
  loading: false,
  error: null,
};

export const authReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case 'auth/loginStart':
      return { ...state, loading: true, error: null };
    case 'auth/loginSuccess':
      return { ...state, loading: false, isLoggedIn: true, user: action.payload };
    case 'auth/loginFailure':
      return { ...state, loading: false, error: action.payload };
    case 'auth/logout':
      return initialState;
    default:
      return state;
  }
};
