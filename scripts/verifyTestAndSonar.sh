executeTestAndSonar () {
  PROJECT_LABEL=$1;
    # Check if a package label was found
  if [[ $PROJECT_LABEL ]]; then
    echo "✔ Running Test Coverage for $PROJECT_LABEL !!"
  else
    echo "================================================================================"
    echo "!! The MR does not satisfy the Package Label requirements !!"
    echo "Added Labels: $CI_MERGE_REQUEST_LABELS"
    echo "Package label helps to understand that MR contains changes related to which package."
    echo "Please make sure to add 'enigma-ui', 'enigma-ui-icons' labels respectively."
    echo "================================================================================"
    exit 1
  fi

  # Run tests for your application
  pnpm -F $PROJECT_LABEL test

   # Set the version from package.json
  VERSION=$(node -p "require('./apps/$PROJECT_LABEL/package.json').version")

   # Extract Sonar project key from properties file
  SONAR_PROJECT_KEY=$(grep 'sonar.projectKey' apps/$PROJECT_LABEL/sonar-project.properties | awk -F= '{print $2}')

  # Check if sonar project key was found
  if [[ $SONAR_PROJECT_KEY ]]; then
    echo "✔ Running Sonar scanner for Project key: $SONAR_PROJECT_KEY (Package: $PROJECT_LABEL) !!"
  else
    echo "================================================================================"
    echo "!! projectKey not found in apps/$PROJECT_LABEL/sonar-project.properties !!"
    echo "Please make sure to add 'sonar.projectKey' inside 'sonar-project.properties' file"
    echo "================================================================================"
    exit 1
  fi
  
  (cd apps/$PROJECT_LABEL && sonar-scanner -Dsonar.sourceEncoding=UTF-8 -Dsonar.branch.name=$CI_COMMIT_REF_NAME -Dsonar.projectVersion=$VERSION)
}

MR_PROJECT_LABEL=$(echo "$CI_MERGE_REQUEST_LABELS" | grep -Eo 'enigma-ui|enigma-ui-icons')

# check if package labels are added
if [ -z "$MR_PROJECT_LABEL" ]; then
  echo "================================================================================"
  echo "!! The MR does not satisfy the Package Label requirements !!"
  echo "Added Labels: $CI_MERGE_REQUEST_LABELS"
  echo "Package label helps to understand that MR contains changes related to which package."
  echo "Please make sure to add 'enigma-ui', 'enigma-ui-icons' labels respectively."
  echo "================================================================================"
  exit 1
else
  pnpm install --frozen-lockfile 
  for PROJECT_LABEL in $MR_PROJECT_LABEL
  do
    executeTestAndSonar $PROJECT_LABEL
  done
fi
