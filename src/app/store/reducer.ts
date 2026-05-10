export interface AppState {
  clicks: number;
}

export const initialState: AppState = {
  clicks: 0
};

export function reducer(state = initialState, action: any): AppState {

  switch (action.type) {

    case 'INCREMENT':
      return {
        ...state,
        clicks: state.clicks + 1
      };

    default:
      return state;
  }

}