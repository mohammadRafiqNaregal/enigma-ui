echo "----- Rebasing branches -----"

# Rebasing $CI_DEFAULT_BRANCH
git fetch origin
git checkout $CI_DEFAULT_BRANCH
git pull origin $CI_DEFAULT_BRANCH
git pull origin $CI_COMMIT_BRANCH
git push origin $CI_DEFAULT_BRANCH

# # Rebasing develop
git fetch origin
git checkout develop
git pull origin develop
git pull origin $CI_DEFAULT_BRANCH
git push origin develop
